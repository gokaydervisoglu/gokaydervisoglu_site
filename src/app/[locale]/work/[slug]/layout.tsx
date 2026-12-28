import type { ReactNode } from "react";
import { Providers } from "@/components/Providers";

export default function ProjectDetailLayout({ children }: { children: ReactNode }) {
  return <Providers>{children}</Providers>;
}
