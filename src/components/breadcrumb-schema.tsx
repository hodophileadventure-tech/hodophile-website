"use client";

import { usePathname } from "next/navigation";

import { JsonLd } from "@/components/JsonLd";
import { breadcrumbData } from "@/lib/seo/breadcrumbs";

const tours = ["Tours", "/tours"] as const;
const umrah = ["Umrah Packages", "/umrah-packages"] as const;

/** Pages whose own template does not already publish a breadcrumb. */
const trails: Record<string, ReadonlyArray<readonly [string, string]>> = {
  "/": [],
  "/our-team": [["Our Team", "/our-team"]],
  "/blogs": [["Blogs", "/blogs"]],
  "/contact-us": [["Contact Us", "/contact-us"]],
  "/destinations": [["Destinations", "/destinations"]],
  "/gallery": [["Gallery", "/gallery"]],
  "/explore-pakistan": [["Explore Pakistan", "/explore-pakistan"]],
  "/honeymoon-packages": [["Honeymoon Packages", "/honeymoon-packages"]],
  "/hotels": [["Hotels", "/hotels"]],
  "/make-my-trip": [["Make My Trip", "/make-my-trip"]],
  "/terms-and-conditions": [["Terms & Conditions", "/terms-and-conditions"]],
  "/privacy-policy": [["Privacy Policy", "/privacy-policy"]],
  "/trip-suggestions": [["Trip Suggestions", "/trip-suggestions"]],
  "/tours": [tours],
  "/tours/adventure": [tours, ["Adventure Tours", "/tours/adventure"]],
  "/tours/northern-tours": [tours, ["Northern Tours", "/tours/northern-tours"]],
  "/tours/southern-tours": [tours, ["Southern Tours", "/tours/southern-tours"]],
  "/umrah-packages": [umrah],
  "/umrah-packages/book": [umrah, ["Book", "/umrah-packages/book"]],
};

export function StaticBreadcrumbSchema() {
  const trail = trails[usePathname()];
  return trail ? <JsonLd data={breadcrumbData(trail)} /> : null;
}
