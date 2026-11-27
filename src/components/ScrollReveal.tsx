"use client";

import { usePathname } from "next/navigation";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function ScrollReveal() {
  const pathname = usePathname();
  useScrollReveal(pathname);
  return null;
}
