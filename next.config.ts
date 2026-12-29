import type { NextConfig } from "next";

import { packageRouteRedirects } from "./src/lib/data/package-routes";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Production optimizations
  reactStrictMode: true,
  
  // Image optimization
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 365, // 1 year
    // Disable built-in image optimization on hosts that block the internal image
    // optimizer or do not allow the `/_next/image` proxy routes.
    unoptimized: true,
  },
  
  // Security headers
  async headers() {
    return [
      // Video caching - aggressive caching for static videos
      {
        source: "/videos/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=604800, stale-while-revalidate=86400",
          },
        ],
      },
      {
        source: "/:video(hero-video|travel-kit)\\.:ext(mp4|webm)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=604800, stale-while-revalidate=86400",
          },
        ],
      },
      // General security headers
      {
        source: "/:path*",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "X-XSS-Protection",
            value: "1; mode=block",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=31536000; includeSubDomains",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "Content-Security-Policy",
            value:
              "default-src 'self'; img-src 'self' data: https: blob:; media-src 'self' https: blob:; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://connect.facebook.net; style-src 'self' 'unsafe-inline'; font-src 'self' data:; connect-src 'self' https:; frame-src 'self' https://www.google.com; base-uri 'self'; form-action 'self';",
          },
        ],
      },
    ];
  },

  // Redirects for SEO (migrate old routes to the canonical URLs)
  async redirects() {
    return [
      {
        source: "/:path*",
        destination: "https://hodophile.pk/:path*",
        permanent: true,
        has: [
          {
            type: "host",
            value: "www.hodophile.pk",
          },
        ],
      },
      {
        source: "/about",
        destination: "/about-us",
        permanent: true,
      },
      {
        source: "/contact",
        destination: "/contact-us",
        permanent: true,
      },
      {
        source: "/inquiry",
        destination: "/contact-us",
        permanent: true,
      },
      {
        source: "/international-tours",
        destination: "/beyond-pakistan",
        permanent: true,
      },
      {
        source: "/indonesia-tours",
        destination: "/beyond-pakistan",
        permanent: true,
      },
      {
        source: "/gorakh-hills-tour",
        destination: "/tours/southern-tours/gorakh-hill-packages",
        permanent: true,
      },
      {
        source: "/hunza-tour-packages",
        destination: "/tours/northern-tours/hunza-valley-tour-packages",
        permanent: true,
      },
      {
        source: "/bhit-khori-night-packages",
        destination: "/tours/southern-tours/bhit-khori-night-packages",
        permanent: true,
      },
      {
        source: "/tours/northern-tours/by-air/skardu-hunza-8-days",
        destination: "/tours/northern-tours/by-air-or-road/skardu-hunza-8-days",
        permanent: true,
      },
      // Short posts merged into full guides. The old /blog/ address goes straight to the guide too.
      { source: "/blogs/photography-routes-hunza-skardu", destination: "/blogs/hunza-valley-travel-guide", permanent: true },
      { source: "/blogs/gilgit-baltistan-adventure-plan", destination: "/blogs/hunza-valley-travel-guide", permanent: true },
      { source: "/blogs/skardu-lakes-and-valleys-guide", destination: "/blogs/skardu-valley-tour-packages-tour-guide", permanent: true },
      { source: "/blogs/winter-road-trip-naran-guide", destination: "/blogs/naran-saif-ul-malook-summer-road-trip-guide", permanent: true },
      { source: "/blogs/offbeat-routes-astor-taobat", destination: "/blogs/astore-and-fairy-meadows-off-beat-north-guide", permanent: true },
      { source: "/blogs/jeep-and-transport-guide-pakistan", destination: "/blogs/astore-and-fairy-meadows-off-beat-north-guide", permanent: true },
      { source: "/blogs/monsoon-travel-swat-kashmir-guide", destination: "/blogs/kashmir-swat-family-and-couple-travel-guide", permanent: true },
      { source: "/blogs/islamabad-culture-and-city-escape", destination: "/blogs/murree-nathia-gali-shogran-weekend-guide", permanent: true },
      { source: "/blogs/cultural-heritage-spots-pakistan", destination: "/blogs/lahore-weekend-city-break-guide", permanent: true },
      { source: "/blogs/festival-travel-pakistan-guide", destination: "/blogs/lahore-weekend-city-break-guide", permanent: true },
      { source: "/blogs/thar-desert-escape-guide", destination: "/blogs/coastal-getaways-karachi-to-ormara", permanent: true },
      { source: "/blogs/quetta-surroundings-guide", destination: "/blogs/coastal-getaways-karachi-to-ormara", permanent: true },
      { source: "/blogs/family-friendly-northern-itineraries", destination: "/blogs/custom-itinerary-planning-tips", permanent: true },
      { source: "/blogs/budget-friendly-pakistan-tours", destination: "/blogs/custom-itinerary-planning-tips", permanent: true },
      { source: "/blogs/mountain-safety-and-packing-tips", destination: "/blogs/custom-itinerary-planning-tips", permanent: true },
      { source: "/blogs/honeymoon-packages-hunza-skardu", destination: "/blogs/best-tour-company-couples-pakistan", permanent: true },
      { source: "/blogs/luxury-hotel-picks-northern-pakistan", destination: "/blogs/best-tour-company-couples-pakistan", permanent: true },
      { source: "/blogs/best-travel-agency-pakistan-10-checks", destination: "/blogs/top-tour-operators-karachi-2026-2027", permanent: true },
      { source: "/blog/photography-routes-hunza-skardu", destination: "/blogs/hunza-valley-travel-guide", permanent: true },
      { source: "/blog/gilgit-baltistan-adventure-plan", destination: "/blogs/hunza-valley-travel-guide", permanent: true },
      { source: "/blog/skardu-lakes-and-valleys-guide", destination: "/blogs/skardu-valley-tour-packages-tour-guide", permanent: true },
      { source: "/blog/winter-road-trip-naran-guide", destination: "/blogs/naran-saif-ul-malook-summer-road-trip-guide", permanent: true },
      { source: "/blog/offbeat-routes-astor-taobat", destination: "/blogs/astore-and-fairy-meadows-off-beat-north-guide", permanent: true },
      { source: "/blog/jeep-and-transport-guide-pakistan", destination: "/blogs/astore-and-fairy-meadows-off-beat-north-guide", permanent: true },
      { source: "/blog/monsoon-travel-swat-kashmir-guide", destination: "/blogs/kashmir-swat-family-and-couple-travel-guide", permanent: true },
      { source: "/blog/islamabad-culture-and-city-escape", destination: "/blogs/murree-nathia-gali-shogran-weekend-guide", permanent: true },
      { source: "/blog/cultural-heritage-spots-pakistan", destination: "/blogs/lahore-weekend-city-break-guide", permanent: true },
      { source: "/blog/festival-travel-pakistan-guide", destination: "/blogs/lahore-weekend-city-break-guide", permanent: true },
      { source: "/blog/thar-desert-escape-guide", destination: "/blogs/coastal-getaways-karachi-to-ormara", permanent: true },
      { source: "/blog/quetta-surroundings-guide", destination: "/blogs/coastal-getaways-karachi-to-ormara", permanent: true },
      { source: "/blog/family-friendly-northern-itineraries", destination: "/blogs/custom-itinerary-planning-tips", permanent: true },
      { source: "/blog/budget-friendly-pakistan-tours", destination: "/blogs/custom-itinerary-planning-tips", permanent: true },
      { source: "/blog/mountain-safety-and-packing-tips", destination: "/blogs/custom-itinerary-planning-tips", permanent: true },
      { source: "/blog/honeymoon-packages-hunza-skardu", destination: "/blogs/best-tour-company-couples-pakistan", permanent: true },
      { source: "/blog/luxury-hotel-picks-northern-pakistan", destination: "/blogs/best-tour-company-couples-pakistan", permanent: true },
      { source: "/blog/best-travel-agency-pakistan-10-checks", destination: "/blogs/top-tour-operators-karachi-2026-2027", permanent: true },
      {
        source: "/blog",
        destination: "/blogs",
        permanent: true,
      },
      {
        source: "/blog/:slug",
        destination: "/blogs/:slug",
        permanent: true,
      },
      {
        source: "/skardu-tour-packages",
        destination: "/tours/northern-tours/skardu-valley-tour-packages",
        permanent: true,
      },
      {
        source: "/quetta-and-ziarat",
        destination: "/tours/southern-tours/quetta-ziyarat-packages",
        permanent: true,
      },
      {
        source: "/packages/skardu-and-hunza",
        destination: "/packages/hunza-and-skardu",
        permanent: true,
      },
      {
        source: "/packages/seasonal-4",
        destination: "/tours/featured/hunza-naltar",
        permanent: true,
      },
      {
        source: "/tours/northern-tours/by-air-or-road",
        destination: "/tours/northern-tours",
        permanent: true,
      },
      {
        source: "/10-best-places-to-visit-in-swat-in-winter",
        destination: "/blogs/snowfall-in-swat-2026-2027",
        permanent: true,
      },
      {
        source: "/packages/3-days-kashmir-ready-to-book",
        destination: "/packages/3-days-kashmir",
        permanent: true,
      },
      {
        // The 10, 15 and 20 day pages are now tabs on one page per package.
        source: "/umrah-packages/:days(10|15|20)-:tier(safar|noor|sukoon|barakah|rahat|manzil|rehmat|haramain|aafiyat|maqam)",
        destination: "/umrah-packages/:tier",
        permanent: true,
      },
      {
        source: "/destinations/khaplu",
        destination: "/destinations/skardu",
        permanent: true,
      },
      {
        source: "/packages/chitral-and-kalash-valley-5-days",
        destination: "/destinations/chitral",
        permanent: true,
      },
      {
        source: "/packages/ayun-fort-inn-and-kalash-5-days",
        destination: "/destinations/chitral",
        permanent: true,
      },
      {
        source: "/packages/uchal-summer-festival-9-days",
        destination: "/packages/uchal-summer-festival-5-days",
        permanent: true,
      },
      {
        source: "/packages/choimus-winter-festival-15-days",
        destination: "/packages/choimus-winter-festival-5-days",
        permanent: true,
      },
      ...packageRouteRedirects,
    ];
  },
};

export default nextConfig;
