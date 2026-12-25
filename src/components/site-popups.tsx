"use client";

import { usePathname } from "next/navigation";

import { DealsPopup } from "@/components/deals-popup";

export function SitePopups() {
  const pathname = usePathname();

  if (pathname === "/make-my-trip" || pathname.startsWith("/quotation-") || pathname.startsWith("/umrah-packages") || pathname === "/beyond-pakistan" || pathname.startsWith("/international") || pathname.startsWith("/id/")) {
    return null;
  }

  return (
    <DealsPopup />
  );
}
