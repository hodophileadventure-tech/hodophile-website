import type { MetadataRoute } from "next";

import { absoluteUrl, allTourRoutes, blogPosts, destinationGalleryRoutes } from "@/lib/site";
import { indexableFeaturedTourRoutePaths } from "@/lib/data/featured-tour-cards";
import { bahasaPageApproved, internationalPages, internationalPaths } from "@/lib/data/international";
import { umrahTiers } from "@/lib/data/umrah-packages";
import { exclusiveOffers, premiumDestinations, readyToBookDestinations } from "@/lib/data/premiumDestinations";
import { tourPackages } from "@/lib/data/tour-packages";
import { tourDiscoveryIdeas } from "@/lib/data/tour-discovery-ideas";
import { getPackagePath, getTitleDayCount } from "@/lib/data/package-routes";
import { additionalHoneymoonPackages } from "@/lib/data/additional-honeymoon-packages";
import { getWinterPackagePath, winterPackages } from "@/lib/data/winter-packages";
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
  internationalPaths.en,
  ...internationalPages.map((page) => `/international/${page.slug}`),
  ...(bahasaPageApproved ? [internationalPaths.id] : []),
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
  ...umrahTiers.map((tier) => `/umrah-packages/${tier.slug}`),
  ...packageRoutes,
  ...winterPackages.map((item) => getWinterPackagePath(item.slug)),
  ...allTourRoutes,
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
