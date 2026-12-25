import type { MetadataRoute } from "next";

import { absoluteUrl, allTourRoutes, blogPosts, destinationGalleryRoutes, tourMenu } from "@/lib/site";
import { getTourPackagesForDestination } from "@/lib/data/tour-packages";
import { indexableFeaturedTourRoutePaths } from "@/lib/data/featured-tour-cards";
import { umrahPackages } from "@/lib/data/umrah-packages";
import { exclusiveOffers, premiumDestinations, readyToBookDestinations } from "@/lib/data/premiumDestinations";
import { tourPackages } from "@/lib/data/tour-packages";
import { tourDiscoveryIdeas } from "@/lib/data/tour-discovery-ideas";
import { getPackagePath, getTitleDayCount } from "@/lib/data/package-routes";
import { additionalHoneymoonPackages } from "@/lib/data/additional-honeymoon-packages";
import { getNorthernAirTourPath, northernAirTours } from "@/lib/data/northern-air-tours";

const packageRoutes = [
  // Longer trips stay out until their real day-by-day plan is added.
  ...[...premiumDestinations, ...readyToBookDestinations, ...exclusiveOffers].filter((item) => getTitleDayCount(item.title) <= 3),
  ...tourPackages.filter((item) => (item.itinerary?.length ?? 0) > 0),
  ...tourDiscoveryIdeas.filter((idea) => !idea.detailHref),
]
  // This duplicate redirects to /packages/3-days-kashmir.
  .filter((item) => item.id !== "ready-kashmir")
  .map((item) => getPackagePath(item.id));

const routes = [...new Set([
  "/",
  "/about-us",
  "/our-team",
  "/blogs",
  ...blogPosts.map((post) => `/blogs/${post.slug}`),
  "/contact-us",
  "/destinations",
  "/explore-pakistan",
  "/beyond-pakistan",
  "/gallery",
  "/hotels",
  "/honeymoon-packages",
  ...Object.keys(additionalHoneymoonPackages).map((slug) => `/honeymoon-packages/${slug}`),
  "/make-my-trip",
  "/terms-and-conditions",
  "/privacy-policy",
  "/trip-suggestions",
  "/tours",
  "/tours/adventure",
  "/umrah-packages",
  "/umrah-packages/book",
  ...umrahPackages.filter((pkg) => pkg.duration === 15).map((pkg) => `/umrah-packages/${pkg.id}`),
  ...packageRoutes,
  ...allTourRoutes.filter((route) => {
    if (route === "/tours/northern-tours/astor-valley-tour-packages") return false; // Empty and noindex.
    if (!route.startsWith("/tours/southern-tours/")) return true;
    const destination = tourMenu.find((group) => group.href === "/tours/southern-tours")?.items.find((item) => item.href === route)?.destinationSlug;
    return Boolean(destination && getTourPackagesForDestination(destination).length > 0);
  }),
  ...northernAirTours.map((tour) => getNorthernAirTourPath(tour.id)),
  ...indexableFeaturedTourRoutePaths,
  ...destinationGalleryRoutes,
])];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: absoluteUrl(route),
    changeFrequency: route === "/blog" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : 0.8,
  }));
}
