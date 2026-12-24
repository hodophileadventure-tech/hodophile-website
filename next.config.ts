import type { NextConfig } from "next";

import { packageRouteRedirects } from "./src/lib/data/package-routes";

const nextConfig: NextConfig = {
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
        source: "/tours/northern-tours/by-air/skardu-hunza-8-days",
        destination: "/tours/northern-tours/by-air-or-road/skardu-hunza-8-days",
        permanent: true,
      },
      ...["safar", "noor", "sukoon", "barakah", "rahat", "manzil", "rehmat", "haramain", "aafiyat", "maqam"].flatMap((tier) => [
        {
          source: `/umrah-packages/10-${tier}`,
          destination: `/umrah-packages/15-${tier}`,
          permanent: true,
        },
        {
          source: `/umrah-packages/20-${tier}`,
          destination: `/umrah-packages/15-${tier}`,
          permanent: true,
        },
      ]),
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
      ...packageRouteRedirects,
    ];
  },
};

export default nextConfig;
