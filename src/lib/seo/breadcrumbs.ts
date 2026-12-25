import { absoluteUrl } from "@/lib/site";

export function breadcrumbData(trail: ReadonlyArray<readonly [string, string]>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [["Home", "/"] as const, ...trail].map(([name, url], index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: absoluteUrl(url),
    })),
  };
}

export function tripSchema(trip: { name: string; description: string; path: string; image?: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: trip.name,
    description: trip.description,
    url: absoluteUrl(trip.path),
    ...(trip.image ? { image: absoluteUrl(trip.image) } : {}),
    provider: { "@type": "TravelAgency", name: "Hodophile Adventures", url: absoluteUrl("/") },
  };
}
