"use client";

import { usePathname } from "next/navigation";

import { DealsPopup } from "@/components/deals-popup";

export function SitePopups() {
  const pathname = usePathname();

  if (pathname === "/make-my-trip" || pathname.startsWith("/umrah-packages")) {
    return null;
  }

  return (
    <DealsPopup />
  );
}
