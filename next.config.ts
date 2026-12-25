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
        destination: "/tours/southern-tours",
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
      ...packageRouteRedirects,
    ];
  },
};

export default nextConfig;
